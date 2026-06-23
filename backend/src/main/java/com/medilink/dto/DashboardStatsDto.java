package com.medilink.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DashboardStatsDto {
    private Long totalDoctors;
    private Long totalPatients;
    private Long totalAppointments;
    private Long pendingAppointments;
    private Long acceptedAppointments;
    private Long completedAppointments;
    private Long cancelledAppointments;
    private BigDecimal totalEarnings;
}
