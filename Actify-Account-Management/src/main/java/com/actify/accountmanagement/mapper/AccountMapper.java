package com.actify.accountmanagement.mapper;

import java.util.List;

import org.springframework.stereotype.Component;

import com.actify.accountmanagement.dto.AccountRequestDto;
import com.actify.accountmanagement.dto.AccountResponseDto;
import com.actify.accountmanagement.entity.Account;

@Component
public class AccountMapper {

	public Account toEntity(AccountRequestDto dto) {
		
		return Account.builder()
				.accountName(dto.getAccountName())
				.email(dto.getEmail())
				.phone(dto.getPhone())
				.website(dto.getWebsite())
				.industry(dto.getIndustry())
				.active(dto.getActive())
				.remark(dto.getRemark())
				.build();
	}
	
	public AccountResponseDto toResponseDto(Account account) {

        return AccountResponseDto.builder()
                .id(account.getId())
                .accountName(account.getAccountName())
                .email(account.getEmail())
                .phone(account.getPhone())
                .website(account.getWebsite())
                .industry(account.getIndustry())
                .active(account.getActive())
                .remark(account.getRemark())
                .build();
    }
	
	public List<AccountResponseDto> toResponseDtoList(List<Account> accounts) {

        return accounts.stream()
                .map(this::toResponseDto)
                .toList();
    }
}
