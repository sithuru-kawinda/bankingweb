package org.bank.authservice.repo;

import org.bank.authservice.Entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

public interface userRepo extends JpaRepository<User,Integer> {

    java.util.Optional<User> findByEmail(String email);
}
