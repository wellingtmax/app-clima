import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ClimaService } from './services/clima.service'
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  cidade  = '';
  clima: any = null;
  previsao: any[] = [];
  erro = '';
  carregando = false;
  temaEscuro = false;
  classeFundo = 'fundo-padrao';
  imagemFundo = 'img/nuvens.jpeg';

  constructor(private climaService: ClimaService) {}

  buscarClima() {
    if (!this.cidade.trim()) {
      this.erro = 'Digite o nome de uma cidade.';
      return;
    }

    this.carregando = true;
    this.erro = '';

    this.climaService.buscarClima(this.cidade).subscribe({
      next: (res) => {
        this.clima =res;
        this.definirFundo(res);
        this.carregando = false;
      },
      error: () => {
        this.erro = 'Cidade nâo encontrada.';
        this.clima = null;
        this.carregando = false;
      }
    });

    this.climaService.buscarPrevisao(this.cidade).subscribe({
      next: (res) => {
        this.previsao = this.filtrarPrevisao5Dias(res.list);
      }
    });
  }

  pegarLocalizacao() {
    if (!navigator.geolocation) {
      this.erro = 'Geolocalização não suportada neste navegador.';
      return;
    }

    this.carregando = true;

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;

        this.climaService.buscarClimaPorLocalizacao(lat, lon).subscribe({
          next: (res) => {
            this.clima = res;
            this.cidade =res.name;
            this.definirFundo(res);
            this.carregando = false;
          },
          error: () => {
            this.erro = 'Erro ao buscar clima pela localização.';
            this.carregando = false;
          }
        });

        this.climaService.buscarPrevisaoPorLocalizacao(lat, lon).subscribe({
          next: (res) => {
            this.previsao = this.filtrarPrevisao5Dias(res.list);
          }
        });
      },
      () => {
        this.erro = 'Permissão de localização negada.';
        this.carregando = false
      }
    );
  }

  filtrarPrevisao5Dias(list: any[]) {
    return list.filter(item => item.dt_txt.includes('12:00:00')).slice(0, 5);
  }

  definirFundo(clima: any) {
  const climaAtual = clima.weather[0].main.toLowerCase();
  const horaAtual = new Date().getHours();

  // 🌙 NOITE
  if (horaAtual >= 18 || horaAtual < 6) {
    this.imagemFundo = 'img/noite.jpg';
    this.classeFundo = 'fundo-noite';

  // ☁️ NUBLADO
  } else if (climaAtual.includes('cloud')) {
    this.imagemFundo = 'img/nuvens.jpeg';
    this.classeFundo = 'fundo-nublado';

  // ☀️ SOL (usa nuvens claro por enquanto)
  } else if (climaAtual.includes('clear')) {
    this.imagemFundo = 'img/nuvens.jpeg';
    this.classeFundo = 'fundo-sol';

  } else {
    this.imagemFundo = 'img/nuvens.jpeg';
    this.classeFundo = 'fundo-padrao';
  }
}

  alternarTema() {
    this.temaEscuro = !this.temaEscuro;

    if (this.temaEscuro) {
      this.imagemFundo = 'img/noite.jpg';
    } else {
      this.imagemFundo = 'img/nuvens.jpeg'
    }
  }

}
