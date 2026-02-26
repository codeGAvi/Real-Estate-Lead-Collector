package com.avinash.real_estate_lead_service.dto.request;


import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class LeadRequest {
    private String title;
    private String price;
    private String location;
    private String ownerName;
    private String mobNo;
    private String source;
}
