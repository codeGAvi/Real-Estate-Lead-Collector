package com.avinash.real_estate_lead_service.controller;


import com.avinash.real_estate_lead_service.dto.request.LeadRequest;
import com.avinash.real_estate_lead_service.entity.Lead;
import com.avinash.real_estate_lead_service.service.leadService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/leads")
public class LeadController {
   @Autowired
   leadService leadService;

    @PostMapping
    public String addLead(@RequestBody LeadRequest leadRequest){
        String lead = leadService.addLead(leadRequest);
        return  lead;
    }

    @GetMapping
    public List<Lead> getAllLeads(){
        return leadService.getAllLead();
    }
}
