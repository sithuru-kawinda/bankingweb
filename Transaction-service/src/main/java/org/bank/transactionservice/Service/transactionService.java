package org.bank.transactionservice.Service;

import lombok.extern.slf4j.Slf4j;
import org.bank.transactionservice.Dto.AccountResponse;
import org.bank.transactionservice.Dto.DebitCreditDto;
import org.bank.transactionservice.Dto.TransferDto;
import org.bank.transactionservice.Dto.UpdateBalanceRequest;
import org.bank.transactionservice.Entity.Transaction;
import org.bank.transactionservice.Entity.TransactionStatus;
import org.bank.transactionservice.Entity.TransactionType;
import org.bank.transactionservice.Feign.AccountServiceClient;
import org.bank.transactionservice.Feign.NotificationServiceClient;
import org.bank.transactionservice.Repo.transactionRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Slf4j
@Service
public class transactionService {

    @Autowired
    private transactionRepo repo;

    @Autowired
    private AccountServiceClient accountClient;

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

    public ResponseEntity<String> transfer(TransferDto req) {
        AccountResponse sender = accountClient.getAccount(req.getFromUserId());
        if (sender.getBalance().compareTo(req.getAmount()) < 0) {
            throw new RuntimeException("Insufficient balance. Available: " + sender.getBalance());
        }

        AccountResponse receiver = accountClient.getAccount(req.getToUserId());

        accountClient.updateBalance(req.getFromUserId(),
                new UpdateBalanceRequest(sender.getBalance().subtract(req.getAmount())));

        accountClient.updateBalance(req.getToUserId(),
                new UpdateBalanceRequest(receiver.getBalance().add(req.getAmount())));

        Transaction t = new Transaction();
        t.setFromUserId(req.getFromUserId());
        t.setToUserId(req.getToUserId());
        t.setAmount(req.getAmount());
        t.setType(TransactionType.TRANSFER);
        t.setStatus(TransactionStatus.SUCCESS);
        t.setDescription(req.getDescription());
        repo.save(t);

        notify("Transfer Successful",
                "Transfer of " + req.getAmount() + " from userId " + req.getFromUserId()
                + " to userId " + req.getToUserId() + " completed successfully.",
                req.getUserEmail());

        return ResponseEntity.ok("Transfer successful. Amount " + req.getAmount() + " sent to userId " + req.getToUserId());
    }

    public ResponseEntity<String> debit(DebitCreditDto req) {
        AccountResponse account = accountClient.getAccount(req.getUserId());
        if (account.getBalance().compareTo(req.getAmount()) < 0) {
            throw new RuntimeException("Insufficient balance. Available: " + account.getBalance());
        }

        accountClient.updateBalance(req.getUserId(),
                new UpdateBalanceRequest(account.getBalance().subtract(req.getAmount())));

        Transaction t = new Transaction();
        t.setFromUserId(req.getUserId());
        t.setAmount(req.getAmount());
        t.setType(TransactionType.DEBIT);
        t.setStatus(TransactionStatus.SUCCESS);
        t.setDescription(req.getDescription());
        repo.save(t);

        notify("Debit Alert",
                "Debit of " + req.getAmount() + " from userId " + req.getUserId()
                + ". New balance: " + account.getBalance().subtract(req.getAmount()),
                req.getUserEmail());

        return ResponseEntity.ok("Debit successful. Debited: " + req.getAmount() + ". New balance: " + account.getBalance().subtract(req.getAmount()));
    }

    public ResponseEntity<String> credit(DebitCreditDto req) {
        AccountResponse account = accountClient.getAccount(req.getUserId());

        accountClient.updateBalance(req.getUserId(),
                new UpdateBalanceRequest(account.getBalance().add(req.getAmount())));

        Transaction t = new Transaction();
        t.setToUserId(req.getUserId());
        t.setAmount(req.getAmount());
        t.setType(TransactionType.CREDIT);
        t.setStatus(TransactionStatus.SUCCESS);
        t.setDescription(req.getDescription());
        repo.save(t);

        notify("Credit Alert",
                "Credit of " + req.getAmount() + " to userId " + req.getUserId()
                + ". New balance: " + account.getBalance().add(req.getAmount()),
                req.getUserEmail());

        return ResponseEntity.ok("Credit successful. Credited: " + req.getAmount() + ". New balance: " + account.getBalance().add(req.getAmount()));
    }

    public ResponseEntity<List<Transaction>> getHistory(Long userId) {
        List<Transaction> transactions = repo.findByFromUserIdOrToUserIdOrderByCreatedAtDesc(userId, userId);
        return ResponseEntity.ok(transactions);
    }
}
