import { Component, input, Input } from '@angular/core';

@Component({
  selector: 'app-contract-tag',
  standalone: true,
  imports: [],
  templateUrl: './contract-tag.component.html',
  styleUrl: './contract-tag.component.css' 
})
export class ContractTagComponent {
  
  contractName = input.required<string>() ;
}
