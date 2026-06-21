package org.bank.authservice.Dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class LoginResponse {
    private Integer userId;
    private String name;
    private String email;
    private String role;
    private String message;
}
