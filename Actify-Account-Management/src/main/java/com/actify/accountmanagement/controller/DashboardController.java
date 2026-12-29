package com.actify.accountmanagement.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.actify.accountmanagement.dto.DashboardResponseDto;
import com.actify.accountmanagement.service.DashboardService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
@CrossOrigin(origins = {
	    "http://localhost:5173",
	    "https://actify-account-management-diphfd56s.vercel.app"
	})
public class DashboardController {

	private final DashboardService dashboardService;
	
	@GetMapping
	public ResponseEntity<DashboardResponseDto> getDashboardData(){
		
		DashboardResponseDto response=
				dashboardService.getDashboardData();
		
		return ResponseEntity.ok(response);
	}
}
