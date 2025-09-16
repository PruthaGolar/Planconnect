import { Component, OnInit } from '@angular/core';
import { CartService, EventCategory } from '../services/cart.service';
import { Router } from '@angular/router';

interface EventCategoryWithImage extends EventCategory {
  image: string;
}

@Component({
  selector: 'app-user-dashboard',
  standalone: false,
  templateUrl: './userdashboard.component.html',
  styleUrls: ['./userdashboard.component.css']
})
export class UserDashboardComponent implements OnInit {
  events: EventCategoryWithImage[] = [];

  constructor(private cartService: CartService, private router: Router) {}

  ngOnInit() {
    this.cartService.getEventCategories().subscribe({
      next: data => {
        this.events = data.map(ev => ({
          ...ev,
          image: this.getEventImage(ev.name)
        }));
      },
      error: err => console.error(err)
    });
  }

  openEvent(eventId: number) {
    console.log('Navigating to vendors for event:', eventId);
    this.router.navigate(['/vendors', eventId]);
  }

  private getEventImage(name: string): string {
    switch (name) {
      case 'Wedding Ceremony':
        return 'https://blog-frontend.envato.com/cdn-cgi/image/width=1280,quality=75,format=auto/uploads/sites/2/2024/02/wedding-site.jpg';
      case 'Corporate Meeting':
        return 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=400&h=300&fit=crop&auto=format';
      case 'Birthday Party':
        return 'https://m.media-amazon.com/images/I/71RAGxJvSQL._SX679_.jpg';
      case 'Music Concert':
        return 'https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2?w=400&h=300&fit=crop&auto=format';
      case 'Product Launch':
        return 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&h=300&fit=crop&auto=format';
      case 'Baby Shower':
        return 'https://plus.unsplash.com/premium_photo-1711638374362-a26eb6bbb281?q=80&w=1112&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D';
      case 'Fashion Show':
        return 'https://www.rathoreuniversity.com/wp-content/uploads/2024/12/brds-annual-fashion-show-2024-slide-24.jpg';
      case 'Art Exhibition':
        return 'https://images.unsplash.com/photo-1529101091764-c3526daf38fe?w=400&h=300&fit=crop&auto=format';
      case 'Sports Tournament':
        return 'https://img.freepik.com/premium-photo/july-sports-tournament-illustration_605905-101547.jpg';
      case 'Cultural Festival':
        return 'https://images.unsplash.com/photo-1508672019048-805c876b67e2?w=400&h=300&fit=crop&auto=format';
      default:
        return 'https://images.unsplash.com/photo-1503264116251-35a269479413?w=400&h=300&fit=crop&auto=format';
    }
  }
}  