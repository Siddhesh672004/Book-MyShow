package com.examly.springapp.util;

import java.util.ArrayList;
import java.util.Collection;
import java.util.List;

import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import com.examly.springapp.entity.User;

// our User wrapped in the format spring security understands
public class UserPrinciple implements UserDetails {

    private String username;
    private String password;
    private List<GrantedAuthority> roles;

    public UserPrinciple(User user) {
        // we login with email, so email works as the "username" here
        this.username = user.getEmail();
        this.password = user.getPassword();

        // user can have multiple roles, but in our case it's either "USER" or "ADMIN"
        this.roles = new ArrayList<>();
        // hasRole("ADMIN") looks for "ROLE_ADMIN"
        this.roles.add(new SimpleGrantedAuthority("ROLE_" + user.getUserRole()));
    } 

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return this.roles;
    }

    @Override
    public String getPassword() {
        return this.password;
    }

    @Override
    public String getUsername() {
        return this.username;
    }

    @Override
    public boolean isAccountNonExpired() {
        return true;
    }

    @Override
    public boolean isAccountNonLocked() {
        return true;
    }

    @Override
    public boolean isCredentialsNonExpired() {
        return true;
    }

    @Override
    public boolean isEnabled() {
        return true;
    }
}
