package org.bank.accountservice.Dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.math.BigDecimal;

@Data
public class accountDto {

    @NotNull(message = "userId is required")
    private Long userId;
    @NotNull(message = "balance is required")
    private BigDecimal balance;
    @NotBlank(message = "username is required")
    private String username;

    @NotBlank(message = "userEmail is required")
    private String userEmail;
}
