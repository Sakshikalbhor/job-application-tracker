package com.sakshi.jobtracker.repository;

import com.sakshi.jobtracker.entity.JobApplication;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
public interface JobApplicationRepository extends JpaRepository<JobApplication, Long> {

	List<JobApplication> findByStatus(String status);
	List<JobApplication> findByCompanyNameContainingIgnoreCase(String companyName);
	List<JobApplication> findAllByOrderByAppliedDateDesc();
	long countByStatus(String status);
}

