package com.sakshi.jobtracker.controller;

import com.sakshi.jobtracker.entity.JobApplication;
import com.sakshi.jobtracker.service.JobApplicationService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import org.springframework.http.ResponseEntity;
import jakarta.validation.Valid;
@CrossOrigin(origins = {
	    "http://localhost:5173",
	    "https://job-application-tracker-sand-psi.vercel.app"
	})
@RestController
@RequestMapping("/api/applications")
public class JobApplicationController {

    private final JobApplicationService jobApplicationService;

    public JobApplicationController(JobApplicationService jobApplicationService) {
        this.jobApplicationService = jobApplicationService;
    }

    @PostMapping
    public JobApplication createJobApplication( @Valid @RequestBody JobApplication jobApplication) {
        return jobApplicationService.saveJobApplication(jobApplication);
    }

    @GetMapping
    public List<JobApplication> getAllJobApplications() {
        return jobApplicationService.getAllJobApplications();
    }

    @GetMapping("/{id}")
    public ResponseEntity<JobApplication> getJobApplicationById(@PathVariable Long id) {
        return jobApplicationService.getJobApplicationById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    @PutMapping("/{id}")
    public ResponseEntity<JobApplication> updateJobApplication(
            @PathVariable Long id,
            @Valid @RequestBody JobApplication updatedApplication) {

        return jobApplicationService.updateJobApplication(id, updatedApplication)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteJobApplication(@PathVariable Long id) {
        return jobApplicationService.getJobApplicationById(id)
                .map(application -> {
                    jobApplicationService.deleteJobApplication(id);
                    return ResponseEntity.noContent().<Void>build();
                })
                .orElse(ResponseEntity.notFound().build());
    }
    @GetMapping("/status/{status}")
    public List<JobApplication> getApplicationsByStatus(@PathVariable String status) {
        return jobApplicationService.getApplicationsByStatus(status);
    }
    @GetMapping("/search")
    public List<JobApplication> searchApplicationsByCompany(
            @RequestParam String companyName) {
        return jobApplicationService.searchApplicationsByCompany(companyName);
    }
    @GetMapping("/sorted")
    public List<JobApplication> getApplicationsSortedByDate() {
        return jobApplicationService.getApplicationsSortedByDate();
    }
    @GetMapping("/count/{status}")
    public long getApplicationCountByStatus(@PathVariable String status) {
        return jobApplicationService.getApplicationCountByStatus(status);
    }
    }
