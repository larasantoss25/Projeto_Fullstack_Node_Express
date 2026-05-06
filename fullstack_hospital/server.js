const express = require('express')
const app = express()
const PORT = 5000

const cors = require('cors')
app.use(express.json())
app.use(cors())

//Array de paciente
const paciente = [
    { id: 1, nomeCompleto: "Ana Silva", dataNascimento: "1996-05-15", cpf: "123.456.789-01" },
    { id: 2, nomeCompleto: "Bruno Oliveira", dataNascimento: "1989-02-20", cpf: "234.567.890-12" },
    { id: 3, nomeCompleto: "Carla Souza", dataNascimento: "1982-11-10", cpf: "345.678.901-23" },
    { id: 4, nomeCompleto: "Diego Santos", dataNascimento: "2005-08-25", cpf: "456.789.012-34" },
    { id: 5, nomeCompleto: "Elena Pereira", dataNascimento: "1964-03-12", cpf: "567.890.123-45" },
    { id: 6, nomeCompleto: "Fabio Costa", dataNascimento: "1993-09-30", cpf: "678.901.234-56" },
    { id: 7, nomeCompleto: "Gisele Rocha", dataNascimento: "1999-01-05", cpf: "789.012.345-67" },
    { id: 8, nomeCompleto: "Hugo Almeida", dataNascimento: "1970-07-18", cpf: "890.123.456-78" },
    { id: 9, nomeCompleto: "Isabela Martins", dataNascimento: "2002-12-22", cpf: "901.234.567-89" },
    { id: 10, nomeCompleto: "João Vitor Lima", dataNascimento: "1977-04-14", cpf: "012.345.678-90" }
  ]

//Array de médicos
const medico = [
    { id: 101, nome: "Dr. Arnaldo Cruz", especialidade: "Cardiologia" },
    { id: 102, nome: "Dra. Beatriz Pereira", especialidade: "Dermatologia" },
    { id: 103, nome: "Dr. Carlos Santos", especialidade: "Ortopedia" },
    { id: 104, nome: "Dra. Daniela Silva", especialidade: "Pediatria" },
    { id: 105, nome: "Dr. Eduardo Albuquerque", especialidade: "Ginecologia" },
    { id: 106, nome: "Dra. Fernanda Lima", especialidade: "Neurologia" },
    { id: 107, nome: "Dr. Gabriel Souza", especialidade: "Oftalmologia" },
    { id: 108, nome: "Dra. Helena Ramos", especialidade: "Psiquiatria" },
    { id: 109, nome: "Dr. Igor Guilherme", especialidade: "Clínica Geral" },
    { id: 110, nome: "Dra. Julia Silva", especialidade: "Endocrinologia" }
  ]

//Array de consultas
const consulta = [
    { id: 501, idPaciente: 1, idMedico: 101, data: "2024-05-10", horario: "09:00", especialidade: "Cardiologia" },
    { id: 502, idPaciente: 2, idMedico: 103, data: "2024-05-10", horario: "10:30", especialidade: "Ortopedia" },
    { id: 503, idPaciente: 3, idMedico: 102, data: "2024-05-11", horario: "14:00", especialidade: "Dermatologia" },
    { id: 504, idPaciente: 4, idMedico: 104, data: "2024-05-11", horario: "08:15", especialidade: "Pediatria" },
    { id: 505, idPaciente: 5, idMedico: 109, data: "2024-05-12", horario: "11:00", especialidade: "Clínica Geral" },
    { id: 506, idPaciente: 6, idMedico: 106, data: "2024-05-12", horario: "16:00", especialidade: "Neurologia" },
    { id: 507, idPaciente: 7, idMedico: 107, data: "2024-05-13", horario: "09:45", especialidade: "Oftalmologia" },
    { id: 508, idPaciente: 8, idMedico: 108, data: "2024-05-13", horario: "13:30", especialidade: "Psiquiatria" },
    { id: 509, idPaciente: 9, idMedico: 110, data: "2024-05-14", horario: "15:20", especialidade: "Endocrinologia" },
    { id: 510, idPaciente: 10, idMedico: 105, data: "2024-05-14", horario: "10:00", especialidade: "Ginecologia" }
  ]

app.get('/', (req, res) => {
    res.json({mensagem: "API Funiconando Perfeitamente"})
    })
    
    app.get('/pacientes', (req, res) => {
        res.json(paciente)
        })

    app.post('/pacientes', (req, res) =>{
        const novoPaciente = {
            id: paciente.length +1,
            nomeCompleto: req.body.nomeCompleto,
            dataNascimento: req.body.dataNascimento, // faltava isso
            cpf: req.body.cpf
        }

        paciente.push(novoPaciente)

        res.status(201).json({mensagem:"Paciente Cadastrado", paciente:novoPaciente})
    })


    //Rota de Atualizar
    app.put('/pacientes/:id', (req, res) =>{
        const id = parseInt(req.params.id)

        const pacienteIndex = paciente.findIndex(p => p.id === id)

        if(pacienteIndex === -1){
            return res.status(404).json({mensagem:"Usuário não encontrado."})
        }

        paciente[pacienteIndex] = {
            ...paciente[pacienteIndex],
            nomeCompleto: req.body.nomeCompleto,
            dataNascimento: req.body.dataNascimento,
            cpf: req.body.cpf
        }
        res.status(200).json({mensagem: "Usuário Atualizado.", usuário:paciente[pacienteIndex]})
    })
//Rota de Deletar
    app.delete('/pacientes/:id', (req, res) =>{
        const id = parseInt(req.params.id)

        const pacienteIndex = paciente.findIndex(p => p.id === id)

        if(pacienteIndex === -1){
            return res.status(404).json({mensagem:"Usuário não encontrado."})
        }

        const removido = paciente.splice(pacienteIndex, 1)

        res.status(200).json({mensagem: "Usuário removido", paciente: removido[0]})
    })
    app.get('/medicos', (req, res) => {
        res.json(medico)
        })
    
    app.get('/consultas', (req, res) => {
        res.json(consulta)
        })
    
    
    app.listen(PORT, () =>{
        console.log(`API rodando na porta ${PORT}`);
    })