package com.actify.accountmanagement.repository;

import java.util.List;

import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.actify.accountmanagement.dto.IndustryCountDto;
import com.actify.accountmanagement.entity.Account;

public interface AccountRepository extends JpaRepository<Account, Long>{

	boolean existsByEmail(String email);

    boolean existsByEmailAndIdNot(String email, Long id);
    
    @Query("""
            SELECT a FROM Account a
            WHERE LOWER(a.accountName) LIKE LOWER(CONCAT('%', :keyword, '%'))
               OR LOWER(a.email) LIKE LOWER(CONCAT('%', :keyword, '%'))
               OR LOWER(a.phone) LIKE LOWER(CONCAT('%', :keyword, '%'))
               OR LOWER(a.industry) LIKE LOWER(CONCAT('%', :keyword, '%'))
            """)
    List<Account> searchAccounts(@Param("keyword") String keyword);
    
    
    long count();
    long countByActiveTrue();
    long countByActiveFalse();
    @Query("""
            SELECT COUNT(DISTINCT a.industry)
            FROM Account a
            WHERE a.industry IS NOT NULL
              AND TRIM(a.industry) <> ''
            """)
    long countDistinctIndustries();
    
    List<Account> findTop5ByOrderByIdDesc();
    
    @Query("""
            SELECT new com.actify.accountmanagement.dto.IndustryCountDto(
                a.industry, COUNT(a)
            )
            FROM Account a
            WHERE a.industry IS NOT NULL
              AND TRIM(a.industry) <> ''
            GROUP BY a.industry
            ORDER BY COUNT(a) DESC
            """)
    List<IndustryCountDto> findTopIndustries(Pageable pageable);
}
