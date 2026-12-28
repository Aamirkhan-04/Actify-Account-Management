package com.actify.accountmanagement.service;

import java.util.List;

import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.actify.accountmanagement.dto.AccountResponseDto;
import com.actify.accountmanagement.dto.DashboardResponseDto;
import com.actify.accountmanagement.dto.IndustryCountDto;
import com.actify.accountmanagement.mapper.AccountMapper;
import com.actify.accountmanagement.repository.AccountRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class DashboardService {

	private final AccountRepository accountRepository;
    private final AccountMapper accountMapper;
    
    @Transactional(readOnly = true)
    public DashboardResponseDto getDashboardData() {
    	
    	long totalAccounts = accountRepository.count();
    	long activeAccounts = accountRepository.countByActiveTrue();
    	long inactiveAccounts = accountRepository.countByActiveFalse();
    	long totalIndustries = accountRepository.countDistinctIndustries();
    	
    	List<AccountResponseDto> recentAccounts  =
    			accountMapper.toResponseDtoList(
    			          accountRepository.findTop5ByOrderByIdDesc());
    	
    	List<IndustryCountDto> topIndustries = 
    			accountRepository.findTopIndustries(
    			                  PageRequest.of(0, 5));
    	
    	return DashboardResponseDto.builder()
    			.totalAccounts(totalAccounts)
    			.activeAccounts(activeAccounts)
    			.inactiveAccounts(inactiveAccounts)
    			.totalIndustries(totalIndustries)
    			.recentAccounts(recentAccounts)
    			.topIndustries(topIndustries)
    			.build();
    }
}
