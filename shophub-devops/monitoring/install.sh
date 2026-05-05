#!/bin/bash
# Script to install Prometheus and Grafana using Helm on Minikube

# 1. Install Helm if not present
if ! command -v helm &> /dev/null
then
    echo "Helm could not be found, installing..."
    curl -fsSL -o get_helm.sh https://raw.githubusercontent.com/helm/helm/main/scripts/get-helm-3
    chmod 700 get_helm.sh
    ./get_helm.sh
    rm ./get_helm.sh
fi

# 2. Add Prometheus Helm repo
helm repo add prometheus-community https://prometheus-community.github.io/helm-charts
helm repo update

# 3. Create a monitoring namespace
kubectl create namespace monitoring

# 4. Install kube-prometheus-stack (includes Prometheus & Grafana)
helm install prometheus prometheus-community/kube-prometheus-stack --namespace monitoring

echo "Monitoring stack installed successfully!"
echo "To access Grafana, run:"
echo "kubectl port-forward svc/prometheus-grafana 3000:80 -n monitoring --address 0.0.0.0"
echo "Grafana Default Login: admin / prom-operator"
