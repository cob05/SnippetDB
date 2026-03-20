"""
Seed Data Script for Code Snippet Manager

This script populates the SQLite database with example code snippets.
Run this script to seed the database with diverse example snippets.
"""

from app import app, db, Snippet


def seed_database():
    """Seed the database with example code snippets"""
    
    with app.app_context():
        # Clear existing snippets
        print("Clearing existing snippets...")
        Snippet.query.delete()
        db.session.commit()
        
        # Define example snippets
        snippets = [
            {
                'title': 'Python File Reader with Context Manager',
                'description': 'A utility function to read file contents safely using context managers. Handles file not found errors and returns content as string.',
                'code': '''def read_file_safely(filepath):
    """Read file contents safely with error handling.
    
    Args:
        filepath: Path to the file to read
        
    Returns:
        File contents as string, or None if error occurs
    """
    try:
        with open(filepath, 'r', encoding='utf-8') as file:
            return file.read()
    except FileNotFoundError:
        print(f"Error: File '{filepath}' not found.")
        return None
    except IOError as e:
        print(f"Error reading file: {e}")
        return None


# Usage example
content = read_file_safely('example.txt')
if content:
    print(content)''',
                'language': 'Python',
                'tags': 'file-handling, utility, error-handling'
            },
            {
                'title': 'JavaScript Debounce Function',
                'description': 'A debounce utility function that delays function execution until after a specified wait time has elapsed since the last call. Useful for search inputs and scroll events.',
                'code': '''/**
 * Debounce function execution
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} Debounced function
 */
function debounce(func, wait = 300) {
    let timeout;
    
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}


// Usage example with search input
const searchInput = document.getElementById('search');
const debouncedSearch = debounce((query) => {
    console.log('Searching for:', query);
    // Make API call here
}, 500);

searchInput.addEventListener('input', (e) => {
    debouncedSearch(e.target.value);
});''',
                'language': 'JavaScript',
                'tags': 'utility, performance, event-handling'
            },
            {
                'title': 'HTML Card Component Template',
                'description': 'A reusable card component template with image, title, description, and action button. Semantic HTML structure with accessibility attributes.',
                'code': '''<article class="card">
    <img 
        src="https://via.placeholder.com/400x200" 
        alt="Card image description"
        class="card__image"
        loading="lazy"
    >
    <div class="card__content">
        <header class="card__header">
            <h2 class="card__title">Card Title</h2>
            <time class="card__date" datetime="2024-01-01">January 1, 2024</time>
        </header>
        <p class="card__description">
            This is a brief description of the card content. 
            It provides context about what the card represents.
        </p>
        <footer class="card__footer">
            <button class="card__button" type="button" aria-label="Learn more about this card">
                Learn More
            </button>
            <a href="#" class="card__link" aria-label="Share this card">Share</a>
        </footer>
    </div>
</article>''',
                'language': 'HTML',
                'tags': 'component, template, accessibility'
            },
            {
                'title': 'CSS Fade In Animation',
                'description': 'A smooth fade-in animation keyframe set with utility classes for different animation durations. Includes a fade-in-up variant for entrance animations.',
                'code': '''/* Fade In Animation Keyframes */
@keyframes fadeIn {
    from {
        opacity: 0;
    }
    to {
        opacity: 1;
    }
}

@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

/* Utility Classes */
.fade-in {
    animation: fadeIn 0.5s ease-in-out;
}

.fade-in-up {
    animation: fadeInUp 0.6s ease-out;
}

.fade-in-fast {
    animation: fadeIn 0.3s ease-in;
}

.fade-in-slow {
    animation: fadeIn 0.8s ease-out;
}

/* Usage */
.element {
    opacity: 0; /* Start hidden */
}

.element.visible {
    opacity: 1;
    animation: fadeIn 0.5s ease-in-out forwards;
}''',
                'language': 'CSS',
                'tags': 'animation, keyframes, utility'
            },
            {
                'title': 'SQL Join Query with Aggregation',
                'description': 'A complex SQL query that joins multiple tables, filters with WHERE clause, groups results, and calculates aggregated values like COUNT and SUM.',
                'code': '''-- Find top customers by total order amount
SELECT 
    c.customer_id,
    c.customer_name,
    c.email,
    COUNT(o.order_id) AS total_orders,
    SUM(oi.quantity * oi.unit_price) AS total_spent,
    AVG(oi.unit_price) AS avg_item_price,
    MAX(o.order_date) AS last_order_date
FROM customers c
LEFT JOIN orders o ON c.customer_id = o.customer_id
LEFT JOIN order_items oi ON o.order_id = oi.order_id
WHERE o.order_date >= DATE_SUB(CURRENT_DATE, INTERVAL 1 YEAR)
    AND o.status = 'completed'
GROUP BY c.customer_id, c.customer_name, c.email
HAVING total_orders > 0
ORDER BY total_spent DESC
LIMIT 10;''',
                'language': 'SQL',
                'tags': 'join, aggregation, query'
            },
            {
                'title': 'TypeScript API Response Interface',
                'description': 'TypeScript type definitions for API responses including generic response wrapper, pagination metadata, and error handling types.',
                'code': '''/** Generic API Response wrapper */
interface ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: ApiError;
    message?: string;
    timestamp: string;
}

/** Pagination metadata */
interface PaginationMeta {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
}

/** Paginated response */
interface PaginatedResponse<T> extends ApiResponse<T[]> {
    pagination: PaginationMeta;
}

/** Error details */
interface ApiError {
    code: string;
    message: string;
    details?: Record<string, unknown>;
}

/** User entity type */
interface User {
    id: string;
    name: string;
    email: string;
    role: 'admin' | 'user' | 'guest';
    createdAt: Date;
}

/** Usage example */
async function fetchUsers(page: number): Promise<PaginatedResponse<User>> {
    const response = await fetch(`/api/users?page=${page}`);
    return response.json();
}''',
                'language': 'TypeScript',
                'tags': 'types, interfaces, api'
            },
            {
                'title': 'Bash Backup Script',
                'description': 'A shell script that creates timestamped backups of specified directories, compresses them, and removes backups older than a specified retention period.',
                'code': '''#!/bin/bash

# Backup Script Configuration
BACKUP_DIR="/backups"
SOURCE_DIRS=("/var/www" "/etc/nginx" "/home/user/data")
RETENTION_DAYS=30
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
LOG_FILE="/var/log/backup.log"

# Create backup directory if it doesn't exist
mkdir -p "$BACKUP_DIR"

# Log function
log() {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] $1" | tee -a "$LOG_FILE"
}

# Start backup
log "Starting backup process..."

# Backup each source directory
for dir in "${SOURCE_DIRS[@]}"; do
    dirname=$(basename "$dir")
    backup_file="$BACKUP_DIR/${dirname}_${TIMESTAMP}.tar.gz"
    
    if [ -d "$dir" ]; then
        log "Backing up $dir to $backup_file"
        tar -czf "$backup_file" "$dir" 2>> "$LOG_FILE"
        
        if [ $? -eq 0 ]; then
            log "Backup successful: $backup_file"
        else
            log "ERROR: Backup failed for $dir"
        fi
    else
        log "WARNING: Directory $dir does not exist, skipping"
    fi
done

# Remove old backups
log "Removing backups older than $RETENTION_DAYS days"
find "$BACKUP_DIR" -name "*.tar.gz" -type f -mtime +$RETENTION_DAYS -delete

log "Backup process completed"''',
                'language': 'Bash',
                'tags': 'backup, automation, shell-script'
            },
            {
                'title': 'JSON Configuration Example',
                'description': 'A comprehensive JSON configuration file for a web application including database settings, server configuration, logging options, and feature flags.',
                'code': '''{
    "app": {
        "name": "MyWebApp",
        "version": "1.0.0",
        "environment": "production",
        "debug": false
    },
    "server": {
        "host": "0.0.0.0",
        "port": 8080,
        "ssl": {
            "enabled": true,
            "certPath": "/etc/ssl/certs/app.crt",
            "keyPath": "/etc/ssl/private/app.key"
        }
    },
    "database": {
        "type": "postgresql",
        "host": "localhost",
        "port": 5432,
        "name": "myapp_db",
        "pool": {
            "min": 5,
            "max": 20,
            "idleTimeout": 30000
        }
    },
    "logging": {
        "level": "info",
        "format": "json",
        "outputs": ["console", "file"],
        "file": {
            "path": "/var/log/app.log",
            "maxSize": "100MB",
            "maxFiles": 10
        }
    },
    "features": {
        "enableCache": true,
        "enableRateLimiting": true,
        "enableMetrics": true,
        "experimentalFeatures": false
    },
    "cors": {
        "allowedOrigins": ["https://example.com", "https://app.example.com"],
        "allowedMethods": ["GET", "POST", "PUT", "DELETE"],
        "allowedHeaders": ["Content-Type", "Authorization"]
    }
}''',
                'language': 'JSON',
                'tags': 'configuration, settings, example'
            }
        ]
        
        # Insert snippets into database
        print(f"Inserting {len(snippets)} snippets...")
        for snippet_data in snippets:
            snippet = Snippet(
                title=snippet_data['title'],
                description=snippet_data['description'],
                code=snippet_data['code'],
                language=snippet_data['language'],
                tags=snippet_data['tags']
            )
            db.session.add(snippet)
            print(f"  - Added: {snippet_data['title']} ({snippet_data['language']})")
        
        # Commit changes
        db.session.commit()
        print("\nDatabase seeded successfully!")
        print(f"Total snippets in database: {Snippet.query.count()}")


if __name__ == '__main__':
    seed_database()
