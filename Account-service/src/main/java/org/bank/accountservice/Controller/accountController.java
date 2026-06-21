package org.bank.accountservice.Controller;

import jakarta.validation.Valid;
import org.bank.accountservice.Dto.accountDto;
import org.bank.accountservice.Dto.updateBalanceDto;
import org.bank.accountservice.Entity.Account;
import org.bank.accountservice.Service.accountService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1")
public class accountController {

    @Autowired
    private accountService service;

    @PostMapping("/accountcreate")
    public ResponseEntity<Account> accountCreate(@RequestBody @Valid accountDto req){
        return ResponseEntity.status(HttpStatus.CREATED).body(service.createAccount(req));
    }

    @GetMapping("/balance/{userId}")
    public ResponseEntity<String> getbalance(@PathVariable Long userId){
        return service.checkBalance(userId);
    }

    @PutMapping("/balance/{userId}")
    public ResponseEntity<String> updateBalance(@PathVariable Long userId, @RequestBody @Valid updateBalanceDto req){
        return service.updateBalance(userId, req);
    }

    @GetMapping("/account/{userId}")
    public ResponseEntity<Account> getAccount(@PathVariable Long userId){
        return service.getAccount(userId);
    }

}
