package com.actify.accountmanagement.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AccountResponseDto {

	private Long id;

    private String accountName;

    private String email;

    private String phone;

    private String website;

    private String industry;

    private Boolean active;

    private String remark;
}
