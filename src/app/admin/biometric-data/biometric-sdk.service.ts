import { Injectable } from '@angular/core';
import { Observable, of, throwError, timer } from 'rxjs';
import { delay, map, switchMap } from 'rxjs/operators';

@Injectable({
    providedIn: 'root'
})
export class BiometricSdkService {

    constructor() { }

    /**
     * Initializes the SDK.
     * In a real implementation, this would load necessary libraries or connect to the device.
     */
    initialize(): Observable<boolean> {
        console.log('BiometricSdkService: Initializing SDK...');
        // Simulate initialization delay
        return of(true).pipe(delay(1000));
    }

    /**
     * Captures a fingerprint.
     * @param fingerName Name of the finger to capture (e.g., 'Left Index')
     * @returns Observable emitting the base64 image data of the captured fingerprint.
     */
    captureFinger(fingerName: string): Observable<string> {
        console.log(`BiometricSdkService: Starting capture for ${fingerName}...`);

        // Simulate waiting for user to place finger
        // In a real scenario, this might be an event from the SDK
        return timer(2000).pipe(
            switchMap(() => {
                console.log(`BiometricSdkService: Finger placed for ${fingerName}. Capturing...`);
                // Simulate processing delay
                return timer(1000);
            }),
            map(() => {
                console.log(`BiometricSdkService: Capture successful for ${fingerName}.`);
                // Return a dummy base64 image (a 1x1 transparent pixel for now, or a placeholder)
                // In a real app, this would be the actual image data from the scanner
                return this.getMockFingerprintImage();
            })
        );
    }

    private getMockFingerprintImage(): string {
        // A simple base64 placeholder image (small gray square)
        return 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGQAAABkCAYAAABw4pVUAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAAZA,SURBVHhe7cEBAQAAAIIg/69uSEAAAAAAAADwBkIAAAH/2PZ4AAAAAElFTkSuQmCC';
    }
}
