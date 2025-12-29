package com.vn.osl.security;

import org.springframework.stereotype.Component;

import java.security.SecureRandom;
import java.time.Instant;
import java.util.Base64;
import java.util.Optional;
import java.util.concurrent.ConcurrentHashMap;

@Component
public class LoginTicketStore {

    public enum ConsumeStatus { OK, USED, EXPIRED, NOT_FOUND }

    public record ConsumeResult(ConsumeStatus status, String accessToken) {
        public static ConsumeResult ok(String token) { return new ConsumeResult(ConsumeStatus.OK, token); }
        public static ConsumeResult used() { return new ConsumeResult(ConsumeStatus.USED, null); }
        public static ConsumeResult expired() { return new ConsumeResult(ConsumeStatus.EXPIRED, null); }
        public static ConsumeResult notFound() { return new ConsumeResult(ConsumeStatus.NOT_FOUND, null); }
    }

    private static class Entry {
        final String accessToken;
        final long expiresAtEpochMs;
        Entry(String accessToken, long expiresAtEpochMs) {
            this.accessToken = accessToken;
            this.expiresAtEpochMs = expiresAtEpochMs;
        }
    }

    private final ConcurrentHashMap<String, Entry> store = new ConcurrentHashMap<>();
    private final ConcurrentHashMap<String, Long> used = new ConcurrentHashMap<>();

    private final long ttlMs = 60_000;      // ticket sống 60s
    private final long usedTtlMs = 120_000; // nhớ "đã dùng" 120s để báo USED
    private final SecureRandom random = new SecureRandom();

    public String issue(String accessToken) {
        cleanupUsed();
        String ticket = newTicket();
        store.put(ticket, new Entry(accessToken, Instant.now().toEpochMilli() + ttlMs));
        return ticket;
    }

    // ✅ One-time consume, lần 2 sẽ ra USED (trong usedTtlMs)
    public ConsumeResult consumeOnce(String ticket) {
        cleanupUsed();

        Long usedUntil = used.get(ticket);
        if (usedUntil != null) {
            if (Instant.now().toEpochMilli() <= usedUntil) return ConsumeResult.used();
            used.remove(ticket);
        }

        Entry e = store.remove(ticket); // atomic: chỉ 1 request lấy được
        if (e == null) return ConsumeResult.notFound();

        if (Instant.now().toEpochMilli() > e.expiresAtEpochMs) {
            return ConsumeResult.expired();
        }

        // đánh dấu đã dùng để lần 2 báo USED
        used.put(ticket, Instant.now().toEpochMilli() + usedTtlMs);
        return ConsumeResult.ok(e.accessToken);
    }

    private String newTicket() {
        byte[] bytes = new byte[32];
        random.nextBytes(bytes);
        return Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);
    }

    private void cleanupUsed() {
        long now = Instant.now().toEpochMilli();
        used.entrySet().removeIf(e -> e.getValue() < now);
    }
}
