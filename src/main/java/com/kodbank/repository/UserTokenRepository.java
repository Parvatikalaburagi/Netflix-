package com.kodbank.repository;

import com.kodbank.entity.UserToken;
import com.kodbank.entity.KodUser;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface UserTokenRepository extends JpaRepository<UserToken, Long> {
    Optional<UserToken> findByToken(String token);
    void deleteByUser(KodUser user);
}
