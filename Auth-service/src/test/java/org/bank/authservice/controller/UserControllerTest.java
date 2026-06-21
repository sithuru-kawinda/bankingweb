package org.bank.authservice.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.bank.authservice.Dto.userDto;
import org.bank.authservice.config.SecurityConfig;
import org.bank.authservice.service.userService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(userController.class)
@Import(SecurityConfig.class)
class UserControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockitoBean
    private userService service;

    @Test
    void register_returnsSuccessMessage() throws Exception {
        when(service.register(any(userDto.class))).thenReturn("User Registered");

        userDto req = new userDto("testuser", "test@example.com", "pass123", "USER", "123456789V");

        mockMvc.perform(post("/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req)))
                .andExpect(status().isOk())
                .andExpect(content().string("User Registered"));
    }

    @Test
    void login_withValidCredentials_returnsSuccess() throws Exception {
        when(service.login(any(userDto.class))).thenReturn("Login successful");

        userDto req = new userDto(null, "test@example.com", "pass123", null, null);

        mockMvc.perform(post("/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req)))
                .andExpect(status().isOk())
                .andExpect(content().string("Login successful"));
    }

    @Test
    void login_withInvalidCredentials_returnsFailure() throws Exception {
        when(service.login(any(userDto.class))).thenReturn("Invalid credentials");

        userDto req = new userDto(null, "wrong@example.com", "wrongpass", null, null);

        mockMvc.perform(post("/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req)))
                .andExpect(status().isOk())
                .andExpect(content().string("Invalid credentials"));
    }
}
