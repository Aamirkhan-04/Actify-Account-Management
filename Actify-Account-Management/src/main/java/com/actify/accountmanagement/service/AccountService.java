package com.actify.accountmanagement.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.actify.accountmanagement.dto.AccountRequestDto;
import com.actify.accountmanagement.dto.AccountResponseDto;
import com.actify.accountmanagement.entity.Account;
import com.actify.accountmanagement.exception.AccountNotFoundException;
import com.actify.accountmanagement.exception.DuplicateAccountException;
import com.actify.accountmanagement.mapper.AccountMapper;
import com.actify.accountmanagement.repository.AccountRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AccountService {

	private final AccountRepository accountRepository;
	private final AccountMapper accountMapper;
	
	@Transactional
	public AccountResponseDto createAccount(AccountRequestDto request) {
		
		 if (accountRepository.existsByEmail(request.getEmail())) {
	            throw new DuplicateAccountException(
	                    "Account already exists with email: " + request.getEmail());
	        }
		
		Account account = accountMapper.toEntity(request);
		
		if (account.getActive()==null) {
			account.setActive(true);
		}
		
		Account savedAccount = accountRepository.save(account);
		 
		return accountMapper.toResponseDto(savedAccount);
	}
	
	@Transactional(readOnly = true)
	public List<AccountResponseDto> getAllAccounts(){
		
		List<Account> accounts = accountRepository.findAll();
		
		return accountMapper.toResponseDtoList(accounts);
	}
	
	@Transactional(readOnly = true)
	public AccountResponseDto getAccountById(Long id) {
		Account account = accountRepository.findById(id)
		    .orElseThrow(()-> new AccountNotFoundException(
		    		"Account not found with ID: " + id));
		
		 return accountMapper.toResponseDto(account);
	}
	
	@Transactional(readOnly = true)
	public List<AccountResponseDto> searchAccounts(String keyword) {
		
		if (keyword == null || keyword.isBlank()) {
	        return List.of();
	    }
		
		List<Account> accounts =
	            accountRepository.searchAccounts(keyword.trim());

	    return accountMapper.toResponseDtoList(accounts);
	}
	
	@Transactional
	public AccountResponseDto updateAccount(Long id, AccountRequestDto request) {
		
		Account existingAccount = accountRepository.findById(id)
                .orElseThrow(() -> new AccountNotFoundException(
                        "Account not found with ID: " + id));
		if (accountRepository.existsByEmailAndIdNot(request.getEmail(), id)) {
			 throw new DuplicateAccountException(
	                    "Another account already exists with email: " + request.getEmail());
		}
		
		    existingAccount.setAccountName(request.getAccountName());
	        existingAccount.setEmail(request.getEmail());
	        existingAccount.setPhone(request.getPhone());
	        existingAccount.setWebsite(request.getWebsite());
	        existingAccount.setIndustry(request.getIndustry());
	        
	        if (request.getActive()!=null) {
	        	 existingAccount.setActive(request.getActive());
			}
	        
	        existingAccount.setRemark(request.getRemark());

	        Account updatedAccount = accountRepository.save(existingAccount);

	        return accountMapper.toResponseDto(updatedAccount);
	}
	
	@Transactional
	public void deleteAccount(Long id) {
		
		Account account = accountRepository.findById(id)
		  .orElseThrow(()-> new AccountNotFoundException(
				  "Account not found with ID: " + id));
		
		accountRepository.delete(account);
	}
}
