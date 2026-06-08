import React from "react";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PersonIcon from "@mui/icons-material/PersonOutlined";
import DocumentsIcon from "@mui/icons-material/DescriptionOutlined";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import ExamsIcon from "@mui/icons-material/EventNoteOutlined";
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import AccountBalance from '@mui/icons-material/AccountBalance';
import ArchiveIcon from '@mui/icons-material/Archive';
import AssignmentIcon from '@mui/icons-material/Assignment';
import Person3Icon from '@mui/icons-material/Person3';
import SchoolIcon from "@mui/icons-material/School"
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import HowToRegIcon from '@mui/icons-material/HowToReg';
import {ADMINISTRATIVO_ROUTES} from "../Routes/administrativoRoutes";


export const administrativoNavigation = [
    {
        label: "Dashboard",
        path: ADMINISTRATIVO_ROUTES.dashboard,
        icon: <DashboardIcon sx={{ fontSize: 18 }} />,
    },

    {
        label: "Mi perfil",
        path: ADMINISTRATIVO_ROUTES.perfil,
        icon: <PersonIcon sx={{ fontSize: 18 }} />,
    },

    {
        label: "Carreras",
        path: ADMINISTRATIVO_ROUTES.carreras,
        icon: <MenuBookIcon sx={{ fontSize: 18 }} />,
    },
    {
        label: "Ciclos Lectivos",
        path: ADMINISTRATIVO_ROUTES.cicloslectivos,
        icon: <DocumentsIcon sx={{ fontSize: 18 }} />,
    },

    {
        label: "Docentes",
        path: ADMINISTRATIVO_ROUTES.docentes,
        icon: <Person3Icon sx={{ fontSize: 18 }} />,
    },

    {
        label: "Turnos de examen",
        path: ADMINISTRATIVO_ROUTES.turnos,
        icon: <CalendarMonthIcon sx={{ fontSize: 18 }} />,
    },

    {
        label: "Mesas de examen",
        path: ADMINISTRATIVO_ROUTES.mesas,
        icon: <ExamsIcon sx={{ fontSize: 18 }} />,
    },

    {
        label: "Estudiantes",
        path: ADMINISTRATIVO_ROUTES.estudiantes,
        icon: <SchoolIcon sx={{ fontSize: 18 }} />,
    },

    {
        label: "Preinscriptos",
        path: ADMINISTRATIVO_ROUTES.preinscriptos,
        icon: <PersonAddIcon sx={{ fontSize: 18 }} />,
    },

    {
        label: "Cooperadora",
        path: ADMINISTRATIVO_ROUTES.cooperadora,
        icon: <AccountBalance sx={{ fontSize: 18 }} />,
    },

    {
        label: "Administrativos",
        path: ADMINISTRATIVO_ROUTES.administrativos,
        icon: <HowToRegIcon sx={{ fontSize: 18 }} />,
    },

    {
        label: "Mabs",
        path: ADMINISTRATIVO_ROUTES.mabs,
        icon: <ArchiveIcon sx={{ fontSize: 18 }} />,
    },

    {
        label: "Plan de estudios",
        path: ADMINISTRATIVO_ROUTES.plandeestudios,
        icon: <AssignmentIcon sx={{ fontSize: 18 }} />,
    },
];