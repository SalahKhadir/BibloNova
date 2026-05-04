package com.biblonova.backend.service;

import com.google.cloud.aiplatform.v1.GenAiTuningServiceClient;
import com.google.cloud.aiplatform.v1.GenAiTuningServiceSettings;
import com.google.cloud.aiplatform.v1.LocationName;
import com.google.cloud.aiplatform.v1.SupervisedTuningSpec;
import com.google.cloud.aiplatform.v1.TuningJob;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.io.IOException;

@Service
@Slf4j
public class TuningService {

    @Value("${gcp.project.id:your-project-id}")
    private String projectId;

    @Value("${gcp.location:us-central1}")
    private String location;

    @Value("${gcp.tuning.dataset.uri:gs://your-bucket/tuning_data.jsonl}")
    private String datasetUri;

    public String createTuningJob() throws IOException {
        String endpoint = String.format("%s-aiplatform.googleapis.com:443", location);
        
        GenAiTuningServiceSettings settings = GenAiTuningServiceSettings.newBuilder()
                .setEndpoint(endpoint)
                .build();

        try (GenAiTuningServiceClient client = GenAiTuningServiceClient.create(settings)) {
            LocationName parent = LocationName.of(projectId, location);
            String baseModel = String.format("projects/%s/locations/%s/publishers/google/models/gemini-2.5-flash-001", projectId, location);

            SupervisedTuningSpec tuningSpec = SupervisedTuningSpec.newBuilder()
                    .setTrainingDatasetUri(datasetUri)
                    .build();

            TuningJob tuningJob = TuningJob.newBuilder()
                    .setBaseModel(baseModel)
                    .setTunedModelDisplayName("biblonova-librarian-v1")
                    .setSupervisedTuningSpec(tuningSpec)
                    .build();

            log.info("Sending TuningJob creation request to Vertex AI for base model: {}", baseModel);
            TuningJob response = client.createTuningJob(parent, tuningJob);
            
            String jobId = response.getName();
            log.info("Tuning Job created successfully. Job Name/ID: {}", jobId);
            
            return jobId;
        } catch (Exception e) {
            log.error("Failed to create tuning job", e);
            throw new RuntimeException("Error creating tuning job: " + e.getMessage(), e);
        }
    }
}
