package com.avinash.real_estate_lead_service.service;

import com.avinash.real_estate_lead_service.dto.request.LeadRequest;
import com.avinash.real_estate_lead_service.entity.Lead;
import com.avinash.real_estate_lead_service.repository.LeadRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class leadService {
 @Autowired
    LeadRepository leadRepository;
    public String addLead(LeadRequest leadRequest) {
         // convert lead request to lead class
        Lead lead = new Lead();
        lead.setTitle(leadRequest.getTitle());
        lead.setPrice(leadRequest.getPrice());
        lead.setLocation(leadRequest.getLocation());
        lead.setOwnerName(leadRequest.getOwnerName());
        lead.setMobNo(leadRequest.getMobNo());
        lead.setSource(leadRequest.getSource());

        // finally save lead into db
        leadRepository.save(lead);
        return "lead added successfully";
    }

    public List<Lead> getAllLead() {
        return leadRepository.findAll();
    }
}
