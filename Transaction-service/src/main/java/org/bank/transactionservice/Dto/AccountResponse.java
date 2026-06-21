package org.bank.transactionservice.Dto;

import lombok.Data;

import java.math.BigDecimal;

@Data
public class AccountResponse {

    private Integer id;
    private Integer userId;
    private BigDecimal balance;
    private String username;
}
