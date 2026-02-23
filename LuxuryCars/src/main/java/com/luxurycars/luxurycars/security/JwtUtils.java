package com.luxurycars.luxurycars.security;

import io.jsonwebtoken.*;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import java.util.Date;

@Component
public class JwtUtils {
  @Value("${jwt.secret}")
  private String jwtSecret;
  @Value("${jwt.expirationMs}")
  private int jwtExpirationMs;

  public String generateToken(String email, String role) {
    Date now = new Date();
    Date exp = new Date(now.getTime() + jwtExpirationMs);
    return Jwts.builder()
      .setSubject(email)
      .claim("role", role != null ? role : "USER")
      .setIssuedAt(now)
      .setExpiration(exp)
      .signWith(io.jsonwebtoken.security.Keys.hmacShaKeyFor(jwtSecret.getBytes()))
      .compact();
  }

  public String getEmailFromJwt(String token) {
    return Jwts.parserBuilder().setSigningKey(jwtSecret.getBytes()).build()
      .parseClaimsJws(token).getBody().getSubject();
  }

  public String getRoleFromJwt(String token) {
    return Jwts.parserBuilder().setSigningKey(jwtSecret.getBytes()).build()
      .parseClaimsJws(token).getBody().get("role", String.class);
  }

  public boolean validateJwt(String token) {
    try {
      Jwts.parserBuilder().setSigningKey(jwtSecret.getBytes()).build().parseClaimsJws(token);
      return true;
    } catch (JwtException e) {
      return false;
    }
  }
}