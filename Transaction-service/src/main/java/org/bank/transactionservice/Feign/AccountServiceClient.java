package org.bank.transactionservice.Feign;

import org.bank.transactionservice.Dto.AccountResponse;
import org.bank.transactionservice.Dto.UpdateBalanceRequest;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;

@FeignClient(name = "Account-service")
public interface AccountServiceClient {

    @GetMapping("/api/v1/account/{userId}")
    AccountResponse getAccount(@PathVariable("userId") Long userId);

    @PutMapping("/api/v1/balance/{userId}")
    String updateBalance(@PathVariable("userId") Long userId, @RequestBody UpdateBalanceRequest req);
}
