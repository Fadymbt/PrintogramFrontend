import { Component, Input, OnInit, ChangeDetectionStrategy } from '@angular/core';
import * as GCodePreview from 'gcode-preview';

@Component({
  standalone: false,
  // Angular 22 makes OnPush the default; this app was written for eager change detection
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-gcode-renderer',
  templateUrl: './gcode-renderer.component.html',
  styleUrls: ['./gcode-renderer.component.css'],
})
export class GcodeRendererComponent implements OnInit {
  @Input() gcode: string;
  @Input() index: number;
  currentIndex: number;
  preview: any;

  constructor() {}

  ngOnInit(): void {
    this.renderGCode();
  }

  renderGCode() {
    let gcodeToRender = this.gcode;
    this.preview = new GCodePreview.WebGLPreview({
      targetId: 'gcode-preview',
      buildVolume: { x: 250, y: 220, z: 200 },
      initialCameraPosition: [0, 400, 450],
    });

    this.preview.processGCode(gcodeToRender);
    document.getElementsByTagName('canvas')[0].style.width = '100%';
    document.getElementsByTagName('canvas')[0].id = 'gcode-renderer-canvas';
    this.preview.resize();
    this.preview.render();
  }
}
