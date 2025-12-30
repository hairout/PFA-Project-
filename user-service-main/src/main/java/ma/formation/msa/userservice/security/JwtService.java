//package ma.formation.msa.userservice.security;
//
//import io.jsonwebtoken.Claims;
//import io.jsonwebtoken.Jwts;
//import io.jsonwebtoken.SignatureAlgorithm;
//import io.jsonwebtoken.security.Keys;
//import org.springframework.stereotype.Service;
//
//import java.security.Key;
//import java.util.Date;
//
//@Service
//public class JwtService {
//
//    private final Key secretKey = Keys.secretKeyFor(SignatureAlgorithm.HS256);
//    private static final long EXPIRATION_TIME = 1000 * 60 * 60 * 24; // 24h
//
//    // ✅ TOKEN AVEC MATRICULE
////    public String generateToken(String email, String role, String matricule) {
////        return Jwts.builder()
////                .setSubject(email)
////                .claim("role", role)
////                .claim("matricule", matricule)
////                .setIssuedAt(new Date())
////                .setExpiration(
////                        new Date(System.currentTimeMillis() + EXPIRATION_TIME)
////                )
////                .signWith(secretKey)
////                .compact();
////    }
//    public String generateToken(String email, String role, String matricule) {
//        return Jwts.builder()
//                .setSubject(email)
//                .claim("role", role)
//                .claim("matricule", matricule)
//                .setIssuedAt(new Date())
//                .setExpiration(new Date(System.currentTimeMillis() + EXPIRATION_TIME))
//                .signWith(secretKey)
//                .compact();
//    }
//
//    private Claims extractAllClaims(String token) {
//        return Jwts.parserBuilder()
//                .setSigningKey(secretKey)
//                .build()
//                .parseClaimsJws(token)
//                .getBody();
//    }
//
//    public String extractEmail(String token) {
//        return extractAllClaims(token).getSubject();
//    }
//
//    public String extractRole(String token) {
//        return extractAllClaims(token).get("role", String.class);
//    }
//
////    public String extractMatricule(String token) {
////        return extractAllClaims(token).get("matricule", String.class);
////    }
//public String extractMatricule(String token) {
//    return extractAllClaims(token).get("matricule", String.class);
//}
//
//    public boolean isTokenValid(String token) {
//        try {
//            extractAllClaims(token);
//            return true;
//        } catch (Exception e) {
//            return false;
//        }
//    }
//}
package ma.formation.msa.userservice.security;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.nio.charset.StandardCharsets;
import java.security.Key;
import java.util.Date;

//@Service
//public class JwtService {
//
//    private final Key secretKey = Keys.secretKeyFor(SignatureAlgorithm.HS256);
//    private static final long EXPIRATION_TIME = 1000 * 60 * 60 * 24; // 24h
//
//    // 🔐 Génération du token
//    public String generateToken(String email, String role, String matricule) {
//        return Jwts.builder()
//                .setSubject(email)
//                .claim("role", role)
//                .claim("matricule", matricule)
//                .setIssuedAt(new Date())
//                .setExpiration(new Date(System.currentTimeMillis() + EXPIRATION_TIME))
//                .signWith(secretKey)
//                .compact();
//    }
//
//    // 🔍 Claims
//    private Claims extractAllClaims(String token) {
//        return Jwts.parserBuilder()
//                .setSigningKey(secretKey)
//                .build()
//                .parseClaimsJws(token)
//                .getBody();
//    }
//
//    public String extractEmail(String token) {
//        return extractAllClaims(token).getSubject();
//    }
//
//    public String extractRole(String token) {
//        return extractAllClaims(token).get("role", String.class);
//    }
//
//    public String extractMatricule(String token) {
//        return extractAllClaims(token).get("matricule", String.class);
//    }
//
//    public boolean isTokenValid(String token) {
//        try {
//            extractAllClaims(token);
//            return true;
//        } catch (Exception e) {
//            return false;
//        }
//    }
//}
@Service
public class JwtService {

    @Value("${jwt.secret}")
    private String secret;

    private Key getKey() {
        return Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
    }

    public String generateToken(String email, String role, String matricule) {
        return Jwts.builder()
                .setSubject(email)
                .claim("role", role)
                .claim("matricule", matricule)
                .setIssuedAt(new Date())
                .setExpiration(new Date(System.currentTimeMillis() + 86400000))
                .signWith(getKey())
                .compact();
    }

    private Claims extractAllClaims(String token) {
        return Jwts.parserBuilder()
                .setSigningKey(getKey())
                .build()
                .parseClaimsJws(token)
                .getBody();
    }

    public boolean isTokenValid(String token) {
        try {
            extractAllClaims(token);
            return true;
        } catch (Exception e) {
            return false;
        }
    }

    public String extractEmail(String token) {
        return extractAllClaims(token).getSubject();
    }

    public String extractRole(String token) {
        return extractAllClaims(token).get("role", String.class);
    }

    public String extractMatricule(String token) {
        return extractAllClaims(token).get("matricule", String.class);
    }
}
