package org.bank.accountservice.Service;

import lombok.extern.slf4j.Slf4j;
import org.bank.accountservice.Dto.accountDto;
import org.bank.accountservice.Dto.updateBalanceDto;
import org.bank.accountservice.Entity.Account;
import org.bank.accountservice.Feign.NotificationServiceClient;
import org.bank.accountservice.Repo.accountRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.Map;

@Slf4j
@Service
public class accountService {

    @Autowired
    private accountRepo repo;

    @Autowired
    private NotificationServiceClient notificationClient;

    private void notify(String subject, String message, String email) {
        try {
            notificationClient.send(Map.of("subject", subject, "message", message, "recipientEmail", email));
            log.info("Notification sent: {}", subject);
        } catch (Exception e) {
            log.error("Notification failed [{}]: {}", subject, e.getMessage());
        }
    }



    public Account createAccount(accountDto req){

        Account account = new Account();
        account.setUserId(Math.toIntExact(req.getUserId()));
        account.setUsername(req.getUsername());
        account.setBalance(req.getBalance());
        account.setUserEmail(req.getUserEmail());


        Account saved = repo.save(account);

        notify("Account Created",
                "New bank account created for " + req.getUsername()
                + " (userId: " + req.getUserId() + ") with initial balance: " + req.getBalance(),
                req.getUserEmail());

        return saved;
    }


    public ResponseEntity<String> checkBalance(Long userId){
        Account account = repo.findFirstByUserIdOrderByIdDesc(userId.intValue())
                .orElseThrow(() -> new RuntimeException("Account Not Found"));

        notify("Balance Inquiry",
                "Balance check for " + account.getUsername()
                + " (userId: " + userId + "). Current balance: " + account.getBalance(),
                account.getUserEmail());

        return ResponseEntity.ok("Your Balance is: " + account.getBalance());
    }

    public ResponseEntity<String> updateBalance(Long userId, updateBalanceDto req){
        Account account = repo.findFirstByUserIdOrderByIdDesc(userId.intValue())
                .orElseThrow(() -> new RuntimeException("Account Not Found"));

        account.setBalance(req.getBalance());
        repo.save(account);

        return ResponseEntity.ok("Balance updated successfully. New Balance: " + account.getBalance());
    }

    public ResponseEntity<Account> getAccount(Long userId){
        Account account = repo.findFirstByUserIdOrderByIdDesc(userId.intValue())
                .orElseThrow(() -> new RuntimeException("Account Not Found"));

        return ResponseEntity.ok(account);
    }
}
