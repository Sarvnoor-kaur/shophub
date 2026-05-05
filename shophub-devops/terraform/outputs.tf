output "instance_public_ip" {
  description = "The public IP address of the EC2 instance"
  value       = aws_instance.shophub_ec2.public_ip
}

output "jenkins_url" {
  description = "URL to access Jenkins"
  value       = "http://${aws_instance.shophub_ec2.public_ip}:8080"
}
