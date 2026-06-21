package org.bank.transactionservice.Repo;

import org.bank.transactionservice.Entity.Transaction;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface transactionRepo extends JpaRepository<Transaction, Long> {

    List<Transaction> findByFromUserIdOrToUserIdOrderByCreatedAtDesc(Long fromUserId, Long toUserId);
}
