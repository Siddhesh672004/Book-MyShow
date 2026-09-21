package com.examly.springapp.util;

import java.util.Date;

import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Component;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;

// creates and reads the jwt token (jjwt 0.9.1 from pom.xml)
@Component
public class JwtUtility {

    // secret key used to sign the token
    private String SECRET = "357638792F423F4428472B4B6250655368566D597133743677397A2443264629";

    // token is valid for 10 hours
    private long EXPIRY = 1000 * 60 * 60 * 10;

    // Here we are using the io.jsonwebtoken.Jwts class to create a JWT token. We set the subject of the token to be the email of the user, set the issued at and expiration dates, and sign the token with our secret key using the HS256 algorithm. Finally, we call compact() to generate the token string.
    public String generateToken(String email) {
        return Jwts.builder()
                .setSubject(email) 
                .setIssuedAt(new Date())
                .setExpiration(new Date(System.currentTimeMillis() + EXPIRY))
                .signWith(SignatureAlgorithm.HS256, SECRET)
                .compact();
    } 

    // Loads the user email again that UDS flow will use to load the user from the database. This is done by extracting the subject from the token, which we set to be the email when we created the token.
    public String extractUsername(String token) { 
        return extractAllClaims(token).getSubject();
    }

    public Date extractExpiration(String token) {
        return extractAllClaims(token).getExpiration();
    }

    // checks the signature and gives back what's inside the token
    private Claims extractAllClaims(String token) {
        return Jwts.parser()
                .setSigningKey(SECRET)
                .parseClaimsJws(token)
                .getBody();
    }

    public boolean validateToken(String token, UserDetails userDetails) {
        String email = extractUsername(token);
        boolean expired = extractExpiration(token).before(new Date());
        return email.equals(userDetails.getUsername()) && !expired;
    }
} 
