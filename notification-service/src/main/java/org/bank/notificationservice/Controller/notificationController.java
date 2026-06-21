package org.bank.notificationservice.Controller;

import jakarta.validation.Valid;
import org.bank.notificationservice.Dto.NotificationRequest;
import org.bank.notificationservice.Service.notificationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/notification")
public class notificationController {

    @Autowired
    private notificationService service;

    @PostMapping("/send")
    public ResponseEntity<String> send(@RequestBody @Valid NotificationRequest req) {
        return service.sendNotification(req);
    }
}
