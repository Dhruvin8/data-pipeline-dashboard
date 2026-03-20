CREATE TABLE metrics (
    id SERIAL PRIMARY KEY,
    pipeline_name VARCHAR(50),
    status VARCHAR(20),
    records_processed INT
);

INSERT INTO metrics (pipeline_name, status, records_processed)
VALUES
('ETL Job 1', 'Success', 1200),
('ETL Job 2', 'Failed', 300),
('Streaming Job', 'Running', 800),
('Batch Job', 'Success', 1500);
