package com.avinash.real_estate_lead_service.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.CreationTimestamp;

import java.util.Date;

@Entity
@Table(name ="leads")
@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
public class Lead {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @Column(nullable = false)
    private String title;

    @Column
    private String price;

    @Column
    private String location;

    @Column
    private String ownerName;

    @Column
    private String mobNo;

    @Column
    private String source;

    @CreationTimestamp
    private Date createdAt;

}
