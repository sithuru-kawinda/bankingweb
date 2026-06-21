package org.bank.backweb;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.netflix.eureka.server.EnableEurekaServer;

@SpringBootApplication
@EnableEurekaServer
public class BackwebApplication {

    public static void main(String[] args) {
        SpringApplication.run(BackwebApplication.class, args);
    }
}
