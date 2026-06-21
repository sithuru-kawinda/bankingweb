package org.bank.authservice.controller;

import jakarta.validation.Valid;
import org.bank.authservice.Dto.LoginResponse;
import org.bank.authservice.Dto.userDto;
import org.bank.authservice.service.userService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RequestMapping("/auth")
@RestController
public class userController {

    @Autowired
    private userService service;

    @PostMapping("/register")
    public ResponseEntity<String> register(@Valid @RequestBody userDto req){
        return ResponseEntity.ok(service.register(req));
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@RequestBody userDto req){
        return ResponseEntity.ok(service.login(req));
    }

}
