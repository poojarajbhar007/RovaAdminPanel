import { CommonModule } from '@angular/common';
import { AfterViewInit, Component } from '@angular/core';
import { trigger, state, style, animate, transition } from '@angular/animations';
import { RouterOutlet } from '@angular/router';
import { CanvasJSAngularChartsModule } from '@canvasjs/angular-charts';

@Component({
  selector: 'app-side-nav',
  standalone: true,
  imports: [CommonModule,RouterOutlet,CanvasJSAngularChartsModule],
  templateUrl: './side-nav.component.html',
  styleUrl: './side-nav.component.scss',
    animations:[
      trigger('slideInOut', [
        state('in', style({
          transform: 'translateX(0)'
        })),
        state('out', style({
          transform: 'translateX(-100%)'
        })),
        transition('in => out', animate('300ms ease-in-out')),
        transition('out => in', animate('300ms ease-in-out'))
      ])
    ]
})

export class SideNavComponent  implements AfterViewInit {
  
  ngAfterViewInit(): void {
    throw new Error('Method not implemented.');
  }

  IsToggleClicked : boolean = false;


  toggleVisibility() {
    this.IsToggleClicked = !this.IsToggleClicked; 
  }

  get sideNavState() {
    return this.IsToggleClicked ? 'out' : 'in';
  }

 
  chartOptions = {
    title: {
      text: 'Monthly Sales Report',
    },
    theme: 'light1',
    animationEnabled: true,
    exportEnabled: false,
    axisY: {
      includeZero: true,
      valueFormatString: '#,##0k',
    },
    data: [
      {
        type: 'area', 
        yValueFormatString: '#,##0k',
        color: '#215417',
        dataPoints: [
          { label: 'Jan', y: 172 },
          { label: 'Feb', y: 189 },
          { label: 'Mar', y: 201 },
          { label: 'Apr', y: 240 },
          { label: 'May', y: 166 },
          { label: 'Jun', y: 196 },
          { label: 'Jul', y: 218 },
          { label: 'Aug', y: 167 },
          { label: 'Sep', y: 175 },
          { label: 'Oct', y: 152 },
          { label: 'Nov', y: 156 },
          { label: 'Dec', y: 164 },
        ],
      },
    ],
  };

 
}
