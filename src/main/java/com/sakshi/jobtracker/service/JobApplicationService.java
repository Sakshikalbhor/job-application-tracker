package com.sakshi.jobtracker.service;

import com.sakshi.jobtracker.entity.JobApplication;
import com.sakshi.jobtracker.repository.JobApplicationRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional; 

@Service
public class JobApplicationService {

    private final JobApplicationRepository jobApplicationRepository;

    public JobApplicationService(JobApplicationRepository jobApplicationRepository) {
        this.jobApplicationRepository = jobApplicationRepository;
    }

    public JobApplication saveJobApplication(JobApplication jobApplication) {
        return jobApplicationRepository.save(jobApplication);
    }

    public List<JobApplication> getAllJobApplications() {
        return jobApplicationRepository.findAll();
    }

    public Optional<JobApplication> getJobApplicationById(Long id) {
        return jobApplicationRepository.findById(id);
    }

    public void deleteJobApplication(Long id) {
        jobApplicationRepository.deleteById(id);
    }

public Optional<JobApplication> updateJobApplication(
        Long id, JobApplication updatedApplication) {

    return jobApplicationRepository.findById(id)
            .map(existingApplication -> {
                existingApplication.setCompanyName(updatedApplication.getCompanyName());
                existingApplication.setJobTitle(updatedApplication.getJobTitle());
                existingApplication.setJobLink(updatedApplication.getJobLink());
                existingApplication.setAppliedDate(updatedApplication.getAppliedDate());
                existingApplication.setStatus(updatedApplication.getStatus());
                existingApplication.setDescription(updatedApplication.getDescription());

                return jobApplicationRepository.save(existingApplication);
            });
}

public List<JobApplication> getApplicationsByStatus(String status) { return jobApplicationRepository.findByStatus(status);
}
public List<JobApplication> searchApplicationsByCompany(String companyName) {
    return jobApplicationRepository.findByCompanyNameContainingIgnoreCase(companyName);
}
public List<JobApplication> getApplicationsSortedByDate() {
    return jobApplicationRepository.findAllByOrderByAppliedDateDesc();
}
public long getApplicationCountByStatus(String status) {
    return jobApplicationRepository.countByStatus(status);
}
}

