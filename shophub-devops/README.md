# Shophub DevOps Pipeline - Complete Step-by-Step Guide

## 1. Project Overview
This project provides a complete end-to-end DevOps CI/CD pipeline for the existing `shophub` React application. It provisions AWS infrastructure using Terraform, sets up an EC2 instance with Docker and Jenkins, uses Jenkins to build and push the Docker image to Docker Hub, and deploys the application to a local Minikube Kubernetes cluster running on the EC2 instance. Finally, it sets up Prometheus and Grafana for monitoring.

## 2. Architecture Diagram

```text
+----------+       +-----------+       +---------------+
| GitHub   | ----> | Jenkins   | ----> | Docker Hub    |
| (Source) | Web   | (CI/CD)   | Push  | (Registry)    |
+----------+ hook  +-----------+       +---------------+
                        |
                        | Deploy (kubectl apply)
                        v
                 +-------------------+
                 | Minikube (K8s)    |
                 | - Deployment (2)  |
                 | - NodePort Service|
                 +-------------------+
                        |
                        | Monitored by
                        v
                 +-------------------+
                 | Prometheus &      |
                 | Grafana           |
                 +-------------------+
```

---

## 3. Prerequisites (Before You Begin)
You must have the following ready before starting:
1. **AWS Account**: An active AWS account.
2. **AWS CLI & Terraform**: Installed on your local machine and configured (`aws configure` with your Access Key and Secret Key).
3. **Docker Hub Account**: Create a free account at [hub.docker.com](https://hub.docker.com/).
4. **GitHub Account**: Your `shophub` repository must be pushed to GitHub.
5. **AWS Key Pair**: 
   - Go to AWS Console -> EC2 -> Key Pairs.
   - Create a new Key Pair named `shophub-key` (or similar) in the `ap-south-1` region. Download the `.pem` file to your local machine.

---

## 4. Step-by-Step Configuration & Execution

### Phase 1: Local Code Adjustments
Before provisioning anything, update the necessary files with your own details:
1. Open `shophub-devops/terraform/variables.tf`.
   - Change `your-key-pair-name` to the exact name of the EC2 Key Pair you created in AWS (e.g., `"shophub-key"`).
2. Open `shophub-devops/Jenkinsfile`.
   - Change `username/shophub` on line 6 to your actual Docker Hub username (e.g., `johndoe/shophub`).
3. Open `shophub-devops/k8s/deployment.yaml`.
   - Change `username/shophub:latest` on line 18 to your actual Docker Hub username.
4. **Commit and push** these changes to your GitHub repository.

### Phase 2: Provision Infrastructure using Terraform
1. Open a terminal on your local machine and navigate to the terraform directory:
   ```bash
   cd shophub-devops/terraform
   ```
2. Initialize Terraform (downloads AWS provider):
   ```bash
   terraform init
   ```
3. Preview the changes:
   ```bash
   terraform plan
   ```
4. Apply the infrastructure:
   ```bash
   terraform apply -auto-approve
   ```
5. **Wait for completion.** Terraform will output `instance_public_ip` (e.g., `3.111.22.33`). Copy this IP address.
6. *Note: It takes about 3-5 minutes for the EC2 instance to fully initialize and install Docker, Jenkins, and Minikube in the background.*

### Phase 3: Accessing the EC2 Instance
1. Connect to your EC2 instance using SSH from your local machine:
   ```bash
   ssh -i /path/to/your-key.pem ubuntu@<EC2_PUBLIC_IP>
   ```
   *(Replace `/path/to/your-key.pem` with the path to your downloaded Key Pair and `<EC2_PUBLIC_IP>` with the IP from Terraform).*
2. Verify that everything was installed correctly:
   ```bash
   docker --version
   jenkins --version
   kubectl version --client
   minikube status
   ```

### Phase 4: Configuring Jenkins
1. Open your web browser and go to `http://<EC2_PUBLIC_IP>:8080`.
2. Retrieve the initial admin password. Run this in your EC2 SSH session:
   ```bash
   sudo cat /var/lib/jenkins/secrets/initialAdminPassword
   ```
3. Copy the password, paste it into the Jenkins UI, and click **Continue**.
4. Click **Install suggested plugins** and wait for them to finish.
5. Create your First Admin User, click **Save and Continue**, and finish the setup.

### Phase 5: Setting up Jenkins Credentials (Docker Hub)
Jenkins needs permission to push your built React image to Docker Hub.
1. In Jenkins, go to **Dashboard > Manage Jenkins > Credentials**.
2. Under "Stores scoped to Jenkins", click on **(global)**.
3. Click **Add Credentials** (top right).
4. Fill in the details:
   - **Kind**: Username with password
   - **Username**: Your Docker Hub username
   - **Password**: Your Docker Hub password
   - **ID**: `dockerhub-credentials` *(Must match exactly as this is used in the Jenkinsfile)*
   - **Description**: Docker Hub login
5. Click **Create**.

### Phase 6: Creating the Jenkins Pipeline
1. Go back to the Jenkins Dashboard and click **New Item**.
2. Name it `shophub-pipeline`, select **Pipeline**, and click **OK**.
3. Scroll down to the **Build Triggers** section and check **GitHub hook trigger for GITScm polling**.
4. Scroll down to the **Pipeline** section:
   - **Definition**: Pipeline script from SCM
   - **SCM**: Git
   - **Repository URL**: Paste your GitHub repository HTTPS URL (e.g., `https://github.com/yourusername/shophub.git`).
   - **Branch Specifier**: `*/main` (or `*/master` depending on your default branch).
   - **Script Path**: `shophub-devops/Jenkinsfile`
5. Click **Save**.

### Phase 7: Configuring GitHub Webhook
This will automatically trigger Jenkins whenever you push code to GitHub.
1. Go to your `shophub` repository on GitHub.
2. Click **Settings > Webhooks > Add webhook**.
3. **Payload URL**: `http://<EC2_PUBLIC_IP>:8080/github-webhook/` *(Don't forget the trailing slash!)*
4. **Content type**: `application/json`
5. Click **Add webhook**. You should see a green checkmark appear next to it after a few seconds.

### Phase 8: Running the CI/CD Pipeline
1. Go to your Jenkins `shophub-pipeline` and click **Build Now** to trigger the first build manually.
2. Monitor the stages (Clone Repository -> Build Docker Image -> Push to Docker Hub -> Deploy to Kubernetes).
3. If it succeeds, the pipeline has successfully deployed your React app to the Minikube cluster!

### Phase 9: Verifying the Kubernetes Deployment
1. Go back to your EC2 SSH terminal.
2. Check if your pods are running:
   ```bash
   kubectl get pods
   ```
   *(You should see 2 pods running for shophub)*
3. Check the service:
   ```bash
   kubectl get svc
   ```
4. Access the React application:
   Since Minikube runs inside the EC2 instance, you access the NodePort via Minikube's IP.
   ```bash
   minikube ip
   ```
   Now run a curl command to see the HTML output of your React app:
   ```bash
   curl http://<MINIKUBE_IP>:30007
   ```

### Phase 10: Setting Up Monitoring (Prometheus & Grafana)
1. In your EC2 SSH terminal, clone your repository (or navigate to it if you already did):
   ```bash
   git clone https://github.com/yourusername/shophub.git
   cd shophub/shophub-devops/monitoring
   ```
2. Run the monitoring installation script:
   ```bash
   chmod +x install.sh
   ./install.sh
   ```
   *(This will take a few minutes to download and start the Prometheus and Grafana containers).*
3. Verify monitoring pods are running:
   ```bash
   kubectl get pods -n monitoring
   ```
4. Port-forward Grafana to access it in your browser:
   ```bash
   kubectl port-forward svc/prometheus-grafana 3000:80 -n monitoring --address 0.0.0.0
   ```
5. Open your browser and go to `http://<EC2_PUBLIC_IP>:3000`.
6. Log in to Grafana:
   - **Username**: `admin`
   - **Password**: `prom-operator`

---

## 5. Troubleshooting
* **Jenkins Docker Permission Denied:** If Jenkins fails on the "Build Docker Image" stage, the `jenkins` user might not have Docker permissions. Run `sudo usermod -aG docker jenkins` and `sudo systemctl restart jenkins` in the EC2 instance, then rebuild.
* **Terraform Authentication Error:** Run `aws configure` on your local machine to ensure your CLI has active credentials.
* **Webhook Not Triggering:** Ensure your EC2 Security Group allows inbound traffic on port `8080` from `0.0.0.0/0`.

## 6. Cleanup (Very Important to Avoid AWS Charges)
When you are done testing, you MUST destroy the AWS resources to avoid hourly EC2 charges.
1. Open a terminal on your local machine.
2. Navigate to the terraform folder:
   ```bash
   cd shophub-devops/terraform
   ```
3. Run the destroy command:
   ```bash
   terraform destroy -auto-approve
   ```
4. Verify in the AWS Console that the EC2 instance has been terminated.
