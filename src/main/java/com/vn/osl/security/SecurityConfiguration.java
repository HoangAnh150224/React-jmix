    package com.vn.osl.security;

    import io.jmix.core.JmixSecurityFilterChainOrder;
    import org.springframework.context.annotation.Bean;
    import org.springframework.context.annotation.Configuration;
    import org.springframework.core.annotation.Order;
    import org.springframework.http.HttpMethod;
    import org.springframework.security.config.annotation.web.builders.HttpSecurity;
    import org.springframework.security.web.SecurityFilterChain;
    import org.springframework.web.cors.CorsConfiguration;
    import org.springframework.web.cors.CorsConfigurationSource;
    import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

    import java.util.List;

    @Configuration
    public class SecurityConfiguration {

        @Bean
        @Order(JmixSecurityFilterChainOrder.CUSTOM)
        SecurityFilterChain apiPublicEndpoints(HttpSecurity http) throws Exception {

            http
                    // áp dụng chain này cho các path dưới đây
                    .securityMatcher("/api/auth/**", "/public/**")

                    // BẮT BUỘC: bật CORS cho Security
                    .cors(cors -> {})

                    // FE gọi API (khác origin), không dùng cookie => tắt CSRF cho chain này
                    .csrf(csrf -> csrf.disable())

                    .authorizeHttpRequests(auth -> auth
                            // mở đúng 2 endpoint auth
                            .requestMatchers(HttpMethod.GET, "/api/auth/login-url").permitAll()
                            .requestMatchers(HttpMethod.GET, "/api/auth/callback").permitAll()
                            .requestMatchers(HttpMethod.POST, "/api/auth/exchange").permitAll()


                            // mở /public/**
                            .requestMatchers("/public/**").permitAll()

                            // preflight
                            .requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()

                            .anyRequest().denyAll()
                    );

            return http.build();
        }

        @Bean
        CorsConfigurationSource corsConfigurationSource() {
            CorsConfiguration config = new CorsConfiguration();
            config.setAllowedOrigins(List.of("http://localhost:5173"));
            config.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS"));
            config.setAllowedHeaders(List.of("*"));
            config.setAllowCredentials(false);

            UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
            source.registerCorsConfiguration("/**", config);
            return source;
        }
    }
