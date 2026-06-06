import { Component, OnInit } from '@angular/core';

@Component({
	selector: 'hinv-rooms',
	imports: [],
	templateUrl: './rooms.html',
	styleUrl: './rooms.scss',
})
export class Rooms{

	hotelName = "Hitlon Hotel";

	numberOfRooms = 10;

	hideRooms = false;

	toggle() {
		this.hideRooms = !this.hideRooms;
	}
}
