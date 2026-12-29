package com.actify.accountmanagement.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.actify.accountmanagement.dto.AccountRequestDto;
import com.actify.accountmanagement.dto.AccountResponseDto;
import com.actify.accountmanagement.service.AccountService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/accounts")
@RequiredArgsConstructor
@CrossOrigin(origins = {
	    "http://localhost:5173",
	    "https://actify-account-management-diphfd56s.vercel.app"
	})
public class AccountController {

	private final AccountService accountService;

	@PostMapping
	public ResponseEntity<AccountResponseDto> createAccount(@Valid 
		@RequestBody AccountRequestDto requestDto){
		
		AccountResponseDto account = accountService.createAccount(requestDto);
		
		return ResponseEntity.status(HttpStatus.CREATED)
				.body(account);
	}
	
	 @GetMapping
	public ResponseEntity<List<AccountResponseDto>> getAllAccount(){
		
		 List<AccountResponseDto> accounts = accountService.getAllAccounts();
		 
		 return ResponseEntity.ok(accounts);
	}
	 
	 @GetMapping("/{id}")
	 public ResponseEntity<AccountResponseDto> getAccountById(@PathVariable Long id){
		 
		 AccountResponseDto response = accountService.getAccountById(id);

	        return ResponseEntity.ok(response);
	 }
	 
	 @GetMapping("/search")
	 public ResponseEntity<List<AccountResponseDto>> searchAccounts(
		        @RequestParam String keyword) {
		 
		 List<AccountResponseDto> response =
		            accountService.searchAccounts(keyword);
		 return ResponseEntity.ok(response);
	 }
	 
	 @PutMapping("/{id}")
	 public ResponseEntity<AccountResponseDto> updateAccount(
	            @PathVariable Long id,
	            @Valid @RequestBody AccountRequestDto request) {
		 
		 AccountResponseDto updateAccount = 
				 accountService.updateAccount(id, request);
		 
		 return ResponseEntity.ok(updateAccount);
	 }
	 
	 @DeleteMapping("/{id}")
	 public ResponseEntity<Void> deleteAccount(@PathVariable Long id){
		 
		 accountService.deleteAccount(id);
		 
		 return ResponseEntity.noContent().build();
	 }
}
