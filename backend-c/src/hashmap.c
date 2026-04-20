#include <stdio.h>
#include <string.h>
#define SIZE 100

typedef struct {
    char id[20];
    char status[50];
    char location[50];
} Shipment;

Shipment table[SIZE];

int hash(char *id) {
    int sum = 0;
    for (int i = 0; id[i]; i++) sum += id[i];
    return sum % SIZE;
}

void insert(char *id, char *status, char *location) {
    int index = hash(id);
    strcpy(table[index].id, id);
    strcpy(table[index].status, status);
    strcpy(table[index].location, location);
}

Shipment* search(char *id) {
    int index = hash(id);
    if (strcmp(table[index].id, id) == 0)
        return &table[index];
    return NULL;
}