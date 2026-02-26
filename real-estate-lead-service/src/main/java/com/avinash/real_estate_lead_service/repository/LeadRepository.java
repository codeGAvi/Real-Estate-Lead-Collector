package com.avinash.real_estate_lead_service.repository;

import com.avinash.real_estate_lead_service.entity.Lead;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface LeadRepository extends JpaRepository<Lead,Integer> {
}
