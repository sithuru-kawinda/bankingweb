package org.bank.transactionservice.Controller;

import jakarta.validation.Valid;
import org.bank.transactionservice.Dto.DebitCreditDto;
import org.bank.transactionservice.Dto.TransferDto;
import org.bank.transactionservice.Entity.Transaction;
import org.bank.transactionservice.Service.transactionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/transaction")
public class transactionController {

    @Autowired
    private transactionService service;

    @PostMapping("/transfer")
    public ResponseEntity<String> transfer(@RequestBody @Valid TransferDto req) {
        return service.transfer(req);
    }

    @PostMapping("/debit")
    public ResponseEntity<String> debit(@RequestBody @Valid DebitCreditDto req) {
        return service.debit(req);
    }

    @PostMapping("/credit")
    public ResponseEntity<String> credit(@RequestBody @Valid DebitCreditDto req) {
        return service.credit(req);
    }

    @GetMapping("/history/{userId}")
    public ResponseEntity<List<Transaction>> getHistory(@PathVariable Long userId) {
        return service.getHistory(userId);
    }
}
