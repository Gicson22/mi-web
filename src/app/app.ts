import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './shared/components/navbar/navbar';
import { Footer } from './shared/components/footer/footer';
import { ProjectModal } from './shared/components/project-modal/project-modal';
import { ToastContainer } from './shared/components/toast-container/toast-container';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Navbar, Footer, ProjectModal, ToastContainer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}