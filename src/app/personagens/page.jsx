'use client';

import { Pagination, Spin } from 'antd';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import CharacterCard from '@/components/CharacterCard/CharacterCard';
import CharacterModal from '@/components/CharacterModal/CharacterModal';
import Navbar from '@/components/Navbar/Navbar';
import { buscarPersonagens } from '@/services/api';
import { alternarFavorito, getIdsFavoritos } from '@/utils/storage';
import styles from './personagens.module.css';

async function carregarPagina(numeroDaPagina) {
    setCarregado(true);
    toast.loading('Carregando Personagens')
}
