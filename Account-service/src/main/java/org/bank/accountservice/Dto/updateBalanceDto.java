package org.bank.accountservice.Dto;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.math.BigDecimal;

@Data
public class updateBalanceDto {

    @NotNull(message = "balance is required")
    private BigDecimal balance;
}
