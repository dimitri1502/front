import { Component, OnInit } from '@angular/core';
import { HelloWorldService } from '../../services/hello-world.service';
import { response } from 'express';

@Component({
  selector: 'app-hello-world',
  imports: [],
  templateUrl: './hello-world.component.html',
  styleUrl: './hello-world.component.scss'
})
export class HelloWorldComponent implements OnInit {

  helloWorldMessage: string = '';
  constructor(private service: HelloWorldService) { }
  ngOnInit(): void {
    this.service.getHelloWorld().subscribe(
      (response: any) => {
        this.helloWorldMessage = response;
        console.log('response', response);

      }
    );
  }
  
}
