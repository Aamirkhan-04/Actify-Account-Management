package com.actify.accountmanagement.dto;

import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DashboardResponseDto {

	private Long totalAccounts;

    private Long activeAccounts;

    private Long inactiveAccounts;

    private Long totalIndustries;

    private List<AccountResponseDto> recentAccounts;

    private List<IndustryCountDto> topIndustries;
}
