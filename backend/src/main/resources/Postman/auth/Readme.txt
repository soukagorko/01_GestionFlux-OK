############ REGISTER  #################
POST: http://localhost:8085/api/auth/register
{
  "prenom": "Abdoulaye",
  "nom": "Diallo",
  "contact": "771234567",
  "role": "ADMIN",
  "serviceId": 1,
  "username": "admin",
  "password": "password"
}

############## LOGIN ############
POST: http://localhost:8080/api/auth/login

{
  "username": "admin",
  "password": "password"
}




########## CHANGE PASSWORD #####
POST: http://localhost:8085/api/auth/change-password
Authorization: Bearer <TOKEN_JWT>
{
  "oldPassword": "password123",
  "newPassword": "NewStrongPass@2025",
  "confirmPassword": "NewStrongPass@2025"
}
