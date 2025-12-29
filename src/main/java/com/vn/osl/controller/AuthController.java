package com.vn.osl.controller;

import com.vn.osl.security.LoginTicketStore;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;

import java.io.IOException;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final LoginTicketStore ticketStore;

    public AuthController(LoginTicketStore ticketStore) {
        this.ticketStore = ticketStore;
    }

    @Value("${app.sso.auth-server-url}")
    private String authServerUrl;

    @Value("${app.sso.realm}")
    private String realm;

    @Value("${spring.security.oauth2.client.registration.keycloak.client-id}")
    private String clientId;

    @Value("${spring.security.oauth2.client.registration.keycloak.client-secret}")
    private String clientSecret;

    @Value("${app.sso.backend-callback-uri}")
    private String backendCallbackUri;

    @Value("${app.sso.frontend-success-url}")
    private String frontendSuccessUrl;

    @GetMapping(value = "/login-url", produces = MediaType.TEXT_PLAIN_VALUE)
    public ResponseEntity<String> getLoginUrl() {
        String url = String.format(
                "%s/realms/%s/protocol/openid-connect/auth?client_id=%s&redirect_uri=%s&response_type=code&scope=openid profile email",
                authServerUrl, realm, clientId, backendCallbackUri
        );
        return ResponseEntity.ok(url);
    }

    @GetMapping("/callback")
    public void callback(@RequestParam("code") String code, HttpServletResponse response) throws IOException {
        RestTemplate restTemplate = new RestTemplate();
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_FORM_URLENCODED);

        MultiValueMap<String, String> map = new LinkedMultiValueMap<>();
        map.add("client_id", clientId);
        map.add("client_secret", clientSecret);
        map.add("grant_type", "authorization_code");
        map.add("code", code);
        map.add("redirect_uri", backendCallbackUri);

        String tokenEndpoint = String.format("%s/realms/%s/protocol/openid-connect/token", authServerUrl, realm);

        try {
            ResponseEntity<Map> tokenResponse =
                    restTemplate.postForEntity(tokenEndpoint, new HttpEntity<>(map, headers), Map.class);

            Map<String, Object> body = tokenResponse.getBody();
            String accessToken = body == null ? null : (String) body.get("access_token");

            if (accessToken == null || accessToken.isBlank()) {
                response.sendRedirect("http://localhost:5173/login?error=token_missing");
                return;
            }

            // ✅ Issue ticket one-time, TTL ngắn
            String ticket = ticketStore.issue(accessToken);

            // ✅ Redirect về FE kèm ticket (không phải token)
            String redirectUrl = String.format("%s?ticket=%s",
                    frontendSuccessUrl,
                    URLEncoder.encode(ticket, StandardCharsets.UTF_8)
            );
            response.sendRedirect(redirectUrl);

        } catch (Exception e) {
            e.printStackTrace();
            response.sendRedirect("http://localhost:5173/login?error=exchange_failed");
        }
    }

    public record ExchangeRequest(String ticket) {}
    public record ExchangeResponse(String accessToken) {}

    @PostMapping(value = "/exchange", consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<?> exchange(@RequestBody ExchangeRequest req) {
        if (req == null || req.ticket() == null || req.ticket().isBlank()) {
            return ResponseEntity.badRequest().body(Map.of("error", "missing_ticket"));
        }

        var result = ticketStore.consumeOnce(req.ticket());

        return switch (result.status()) {
            case OK -> ResponseEntity.ok(new ExchangeResponse(result.accessToken()));
            case USED -> ResponseEntity.status(HttpStatus.CONFLICT).body(Map.of("error", "ticket_used"));
            case EXPIRED -> ResponseEntity.status(HttpStatus.GONE).body(Map.of("error", "ticket_expired"));
            case NOT_FOUND -> ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("error", "invalid_ticket"));
        };
    }

}
