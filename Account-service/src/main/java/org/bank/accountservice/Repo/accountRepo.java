package org.bank.accountservice.Repo;

import org.bank.accountservice.Entity.Account;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface accountRepo extends JpaRepository<Account , Integer> {

    Optional<Account> findFirstByUserIdOrderByIdDesc(Integer userId);
}
